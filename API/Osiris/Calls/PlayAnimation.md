### Description

Plays the animation with `_Animation` short name on `_SourceObject`. Once the animation has finished playing, `_Event` will be thrown as an Entity Event.

### Further Information

To access a specific animation, it needs to have a *Short Name*. Find all animations with a *Short Name* in the *Short Names List Viewer.*

### Full Definitions

`call PlayAnimation((GUIDSTRING)_SourceObject, (ANIMATION)_Animation, (STRING)_Event)`

`call PlayAnimation((GUIDSTRING)_SourceObject, (ANIMATION)_Animation)`

### Example(s)

```
PROC
PROC_FlyBirdToRoof()
THEN
PlayAnimation(_MonasteryApproach_Bird, _CUST_TakeOff, "BluejayTeleportEvent");
SetFlag((FLAG)_State_OnRoof);

IF
EntityEvent(_MonasteryApproach_Bird,"BluejayTeleportEvent")
THEN
TeleportTo(_MonasteryApproach_Bird, _Roof_BluejayNestPos);
PlayAnimation(_MonasteryApproach_Bird, _CUST_Landing, "Roof_BlueBirdLanded");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlayAnimation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlayAnimation)
- [Source](https://docs.baldursgate3.game/index.php?title=PlayAnimation)
