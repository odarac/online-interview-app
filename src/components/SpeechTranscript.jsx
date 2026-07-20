import { useRef, useState } from 'react';
import { getTranscriber } from '../ai/ai';
import { read_audio } from '@huggingface/transformers'; // Utility to decode audio Blob → Float32Array

const SpeechTranscript = ({ onTranscript }) => {
  // Recording + UI state
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [submitted, setSubmitted] = useState(false); 

  // References for MediaRecorder and audio chunks
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  /** Handler for toggling recording state.
   * On start: request mic access, begin recording.
   * On stop: finalize recording, process audio blob.
   */
  async function toggleRecord() {
    if (submitted) return;

    if (recording) {
      // Stop recording if already recording
      mediaRecorderRef.current?.stop();
      setRecording(false);
      return;
    }

    // Reset state for a fresh transcript
    // setTranscript('');   x
    // Ask user for mic access
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    chunksRef.current = [];

    // Collect audio data as it becomes available
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    // On stop: assemble blob, decode it, and transcribe
    recorder.onstop = async () => {
      try {
        // Create a blob from the recorded chunks
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });

        /** --- Audio Decoding Step ---
         * Whisper expects raw waveform data at 16kHz sample rate in Float32Array format.
         * `read_audio(...)` handles:
         * - Decoding via Web Audio APIs
         * - Resampling to 16000 Hz
         * - Converting to mono (if stereo)
         */
        const url = URL.createObjectURL(blob);
        const audioData = await read_audio(url, 16000);
        URL.revokeObjectURL(url);

        setBusy(true);

        // Lazy-load the Whisper Tiny model and run transcription
        const transcriber = await getTranscriber();
        const output = await transcriber(audioData);

        setTranscript(output.text || '');
        onTranscript && onTranscript(output.text || '');
        
        setSubmitted(true);   
      } catch (err) {
        console.error('Transcription failed:', err);
        setTranscript('Error: ' + (err.message || err));
      } finally {
        // Clean up mic stream and loading state
        stream.getTracks().forEach((t) => t.stop());
        setBusy(false);
      }
    };

    // Start recording
    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  }

  return (
    <div className="mb-4" style={{ maxWidth: 720 }}>

      {/* Record / Stop Button */}
      <button
        className={`btn ${recording ? 'btn-error' : 'btn-success'}`}
        onClick={toggleRecord}
        disabled={busy || submitted} 
      >
        {recording ? 'Stop Recording' : 'Start Recording'}
      </button>

      {busy && <p className="mt-2 text-sm">Transcribing…</p>}

      {/* Transcript Display */}
      {transcript && (<p className="mt-2 whitespace-pre-wrap">{transcript}</p>)}
    </div>
  );
}

export default SpeechTranscript;