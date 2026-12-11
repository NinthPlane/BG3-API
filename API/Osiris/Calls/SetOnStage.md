### Description

Depending on whether `_Bool` is 0 or 1, sets `_Object` either off-stage or on-stage. `_Object` can be a character or an item.

By default, all objects are on stage. When an object is set off-stage,

- it becomes inactive
- it will *still* receive events
- it becomes invisible and cannot be interacted with by anything or anyone using game mechanics (combat, surfaces)
- it won't take up room on the AI-grid: other items/characters can occupy the space where the object was located

### Full Definitions

`call SetOnStage((GUIDSTRING)_Object, (INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetOnStage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetOnStage)
- [Source](https://docs.baldursgate3.game/index.php?title=SetOnStage)
