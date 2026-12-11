### Description

Plays a looping animation on `_SourceObject`.

Parameters:

- `_StartAnimation` plays once, then the `_LoopAnimation` which loops indefinitely. Once [StopAnimation](StopAnimation.md) is called, the `_EndAnimation` is played.
- `_LoopVariations` can be added if you want a different animation variations to be played each time the call is made.
- `_StartAnimation`, `_EndAnimation` , and `_LoopVariations` are optional and can be `NULL_00000000-0000-0000-0000-000000000000`

### Full Definitions

`call PlayLoopingAnimation((GUIDSTRING)_SourceObject, (ANIMATION)_StartAnimation, (ANIMATION)_LoopAnimation, (ANIMATION)_EndAnimation, (ANIMATION)_LoopVariation1, (ANIMATION)_LoopVariation2, (ANIMATION)_LoopVariation3, (ANIMATION)_LoopVariation4)`

### See Also

- [StopAnimation](StopAnimation.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlayLoopingAnimation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlayLoopingAnimation)
- [Source](https://docs.baldursgate3.game/index.php?title=PlayLoopingAnimation)
