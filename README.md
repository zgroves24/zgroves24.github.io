# Zachary Groves

A personal portfolio for [GitHub Pages](https://zgroves24.github.io/). Enter through the tunnel with Alabama Hockey or start on the Quad at Alabama. Both routes lead to GradePath, a summer at ISG and the upcoming Starlink internship. Work, About, Places, Contact and each chapter have direct URLs. Every story is accessible without playing.

## Local preview

Run `npm ci`, `npm run build`, then `npm run preview`. Open [the preview](http://127.0.0.1:4321/). Rebuild and commit `assets/orbit/stage.js` with any source changes under `src/`. GitHub Pages serves the root of `main`.

## Touring the portfolio

| Destination | Interaction |
| --- | --- |
| `#home` | Start on the ice, start on campus, resume the last chapter or go straight to Work. |
| `#hockey` and `#team` | Flip the foil card and browse four photo stories. |
| `#shootout` | Three breakaways with a straight rush, a wide left entry and a right entry. The goalie adjusts the starting position based on the previous shot. Hold a side, change direction, then release to shoot. Arrow keys or WASD move the aim, Space shoots. Two goals earn Breakaway Ice. Three earn Hat Trick Gold. A goal triggers a skippable replay from beside the net. Change the finish or save the card from the hockey page. |
| `#quad` | Ring Denny Chimes, view the grounds and continue to the AI Club or research. This stop is also on the Tuscaloosa map. |
| `#ai-club` and `#campus` | Read about the September meetings with UA President Peter Mohler and Gill Haus, [CIO of Consumer & Community Banking](https://media.chase.com/leadership/gill-haus). |
| `#gradepath` and `#product` | Explore the phone or follow the sample final replacement rule across its three screens. |
| `#engineering` | Pause the stride, reveal the joints or compare the two knee peaks at their respective points in time. |
| `#isg` | Choose a part of the internship to reshape the typography. The artwork represents the topics, with no company data. |
| `#launch` and `#orbit` | Follow Starship from liftoff to stage separation, watch the folded satellite slide out of the upper stage and see the solar panels open at sunrise. Skip directly to the incoming role at any point. |
| `#work` | Browse experience and leadership, then open [Sound Slice](https://zgroves24.github.io/sound-slice/) or [Model Review](https://zgroves24.github.io/model-review/). Both tools start with synthetic examples. |
| `#map` | Select a city and open the related stories. |

One Three.js scene, camera and flight clock carry the shot from liftoff through deployment. The opening bay is mounted on the upper stage from the start, and the same Earth stays in view after the ascent through the clouds. The route changes to `#orbit` after the last hinge opens or when the viewer skips. In orbit, drag horizontally or vertically for unrestricted rotation. Shift-drag, use Q and E with the model focused, or twist with two fingers to roll. The expand button opens a larger view with slider, wheel and pinch zoom. Reset restores the initial angle.

Escape pauses play or exits an expanded view. On a focused model, arrows rotate and Enter resets the view. Space toggles gait playback in the lab. The browser stores the best hockey result and last chapter in localStorage under `groves-breakaway-v2`. Reduced motion skips the launch and orbital camera sequence. Without WebGL, stills and direct links replace the animated scenes and the game. The map, gallery, card flip and enlarged phone screens remain available.

## Audio and artwork

Sound starts enabled and becomes available on the first interaction. The header and rink controls share the same mute setting, including the bells. The tower button plays a short local excerpt of [Craig Smith's CC0 clock tower recording](https://freesound.org/people/craigsmith/sounds/438211/). It uses the [Westminster pattern played on campus](https://dennychimes.ua.edu/listen/). The source does not identify it as a Denny Chimes field recording. No third-party media player loads.

The rink, launch, orbital view and kinetic typography use Three.js. The 1.7-second replay interpolates poses and puck movement from the scoring play. The goalie simulation subdivides slow frames to resolve shot timing independently of rendering. The game and flight adjust render resolution under sustained GPU load. The clock and three shot indicators update when the game publishes a rinkstatus event.

The phone and Quad were modeled in Blender and exported to `handset.glb` and `quad.glb`. The tower height follows the published 115 feet. Intermediate dimensions were estimated from [UA’s section drawing](https://dennychimes.ua.edu/wp-content/uploads/2026/02/DC-Blueprint-Scrubbed-.jpeg) and [tower photographs](https://dennychimes.ua.edu/inside/). The grounds are an interpretation.

The ship, launch environment, satellite and flight effects use Three.js. The [Starship vehicle reference](https://new.spacex.com/vehicles/starship) and [Starlink V3 reference](https://starlink.com/ls/updates/starlink-version-3-satellites) informed the shapes. The launch site, vehicle details and time-compressed animation are artistic interpretations. The deployment bay and satellite folding sequence are illustrative. The [Starlink wordmark](https://www.starlink.com/assets/images/logo/logo_white.png) identifies the team. The globe uses [NASA Earth Observatory Black Marble imagery](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/) from Suomi NPP VIIRS. Font and library licenses are in `assets/orbit/`.

The hockey card combines two personal action photographs, custom lettering and a shader with a separate foil mask. The club presentation photo comes from Zachary’s LinkedIn post. GradePath screens are December 2026 design previews with sample coursework.

The gait viewer uses [CMU Graphics Lab walk 07_01](https://mocap.cs.cmu.edu/subjects.php?subjectnumber=7), converted from [BVH](https://github.com/una-dinosauria/cmu-mocap/blob/master/data/007/07_01.bvh) into relative joint positions. Knee flexion comes from the 3D hip, knee and ankle vectors. The point cloud is illustrative. No research participant records or private product data are included.

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
