# Mendengarkan ulang potongan narasi (pengenal suara Whisper small, jalan lokal, gratis). Model: rilis asr-models k2-fsa/sherpa-onnx di GitHub,
# ekstrak ke /tmp/w/asr/m. Pakai: python3 dengar.py <wav> 0-3.1 3.6-7.1 ...
import sherpa_onnx,sys,glob,subprocess,numpy as np
d=glob.glob('/tmp/w/asr/m/*')[0]
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'/small-encoder.int8.onnx',decoder=d+'/small-decoder.int8.onnx',tokens=d+'/small-tokens.txt',language='id',num_threads=4)
def baca(f,a=None,b=None):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-ss',str(a),'-to',str(b)] if a is not None else [])+['-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    s=r.create_stream();s.accept_waveform(16000,np.concatenate([np.zeros(4800,np.float32),x,np.zeros(8000,np.float32)]));r.decode_stream(s);return s.result.text
if __name__=='__main__':
    f=sys.argv[1]
    for q in sys.argv[2:]:
        a,b=map(float,q.split('-'));print(q,baca(f,a,b))
