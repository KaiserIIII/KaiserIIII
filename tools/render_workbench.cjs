// Run after python tools/render_live_metrics.py --art-only.
// Chromium samples one cycle of the cover's own CSS timeline.
const {chromium} = require('playwright');
const {spawnSync} = require('node:child_process');
const {mkdtempSync, rmSync} = require('node:fs');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');

async function render() {
  const assets = join(__dirname, '..', 'assets');
  const browser = await chromium.launch({executablePath:process.env.QA_BROWSER});
  const frames = mkdtempSync(join(tmpdir(), 'workbench-'));
  try {
    const page = await browser.newPage({
      viewport:{width:1200, height:400}, reducedMotion:'no-preference'
    });
    await page.goto(pathToFileURL(join(assets,'profile-hero.svg')).href);
    await page.evaluate(async()=>{
      await document.fonts.ready;
      const timeline = document.getAnimations();
      if (!timeline.length) throw new Error('Missing SVG motion');
      timeline.forEach(animation=>animation.pause());
    });
    for (let frame=0; frame<120; frame++) {
      await page.evaluate(time=>{
        for (const animation of document.getAnimations()) animation.currentTime=time;
      },frame*1000/15);
      await page.screenshot({path:join(frames,String(frame).padStart(3,'0')+'.png')});
    }
    const result=spawnSync('ffmpeg',[
      '-v','error','-y','-framerate','15','-i',join(frames,'%03d.png'),
      '-filter_complex','[0:v]split[a][b];[a]palettegen=reserve_transparent=1[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
      '-loop','0',process.argv[2]||join(assets,'workbench.gif')
    ],{stdio:'inherit',windowsHide:true});
    if (result.status!==0) throw result.error||new Error('GIF encoding failed');
  } finally {
    await browser.close();
    rmSync(frames,{recursive:true,force:true});
  }
}
render().catch(error=>{console.error(error);process.exitCode=1;});
