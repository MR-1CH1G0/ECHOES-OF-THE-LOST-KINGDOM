# Echoes of the Lost Kingdom

A browser-playable 3D fantasy adventure prototype built with Three.js. The current build has a 50-chapter campaign framework, survival systems, enemy waves, chapter bosses, and an Ancient Dungeon.

## Run locally
Serve the repository as a static site (for example, `python -m http.server 8000`) and open `http://localhost:8000`.

## Controls
- **Desktop:** WASD move, hold Shift to sprint, Space jump, J sword attack, K firebolt, E interact with dungeon gates or gather nearby supplies, F eat, G drink.
- **Mobile:** left virtual joystick plus Jump, Sword, Fire, Interact, Gather, Eat, and Drink buttons.

## Current features
- 50 named chapters with escalating enemy waves and a boss encounter in each chapter.
- Chapter advancement is locked until every living enemy, including the boss, is defeated; bosses wait until minions are cleared.
- Third-person 3D adventure with generated forests, ruins, raised platforms, and a large wilderness.
- Health, mana, hunger, and thirst systems; food and water restock at each chapter transition.
- Gatherable food, water, wood, treasure, and relics.
- Sword attacks and directional firebolts based on player facing.
- Ancient Dungeon enter/exit gates and two interactable reward caches.
- Desktop keyboard and mobile touch controls.

## Known limitations that still need development
- Dungeon walls are visual only and do not fully block movement. Add collision volumes or a physics engine (such as Rapier) around each wall, corridor, and doorway; ensure the doorway gaps remain passable.
- Generated regions still reuse primitive geometry and do not yet have unique authored layouts, animations, or boss abilities.
- Platform support only handles landing on top surfaces; side collisions and a complete physics model are not implemented.
- The world still uses many individual tree/rock meshes. Convert forests and rocks to `THREE.InstancedMesh`, reduce shadow-casting objects, and profile on low-end mobile devices.
- No persistent save/load, robust checkpoint system, audio, quest-state persistence, or branching endings yet.
- Verify GitHub Pages deployment in the repository Actions tab; the presence of a workflow does not guarantee a successful deployment.

## Validation
GitHub Actions extracts the inline JavaScript module and runs Node syntax and structural checks. Real gameplay QA is still required on desktop and mobile browsers.
