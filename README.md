# dust3r4Mac

## Run
git clone https://github.com/tejaswigowda/dust3r4M/
npm install
npm start

## Build 

### pyinstaller
```
cd dust3r/

/Users/`whoami`/miniconda3/envs/dust3r/bin/python -m PyInstaller --clean demo.py --collect-all dust3r --collect-all gradio_client --collect-all safehttpx --collect-all croco --add-data=/Users/`whoami`/Downloads/dust3r4M/dust3r/dust3r:dust3r --add-data=/Users/`whoami`/miniconda3/envs/dust3r/lib/python3.11/site-packages/gradio:gradio --add-data=/Users/`whoami`/miniconda3/envs/dust3r/lib/python3.11/site-packages/gradio_client:gradio_client --add-data=/Users/`whoami`/miniconda3/envs/dust3r/lib/python3.11/site-packages/safehttpx:safehttpx --add-data=/Users/`whoami`/miniconda3/envs/dust3r/lib/python3.11/site-packages/croco:croco --add-data=/Users/`whoami`/miniconda3/envs/dust3r/lib/python3.11/site-packages/groovy:groovy --paths site-packages
```

#### Test
```
./dist/demo/demo --weights checkpoints/DUSt3R_ViTLarge_BaseDecoder_512_dpt.pth --device mps
```

## electron builder

electron-builder --mac -c.mac.identity=null                                      