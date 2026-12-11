### Description

Detaches the `_AttachedBone` of the `_SpringObject` from the object it is attached to.

### Full Definitions

`call DetachSpring((GUIDSTRING)_SpringObject, (STRING)_AttachedBone)`

### Example(s)

```
PROC
PROC_SetValeriaChained(0)
THEN
DB_ValeriaFreed(1);
SetFlag(_State_FreedValeria);
DetachSpring(_Baptism_Chain01_Spring,"Dummy_Attach_01");
DetachSpring(_Baptism_Chain01_Spring,"Dummy_Attach_02");
SetOnStage(_Baptism_Chain01_Spring,0);
```

### See Also

- [AttachSpring](AttachSpring.md)
- [ClearSpring](ClearSpring.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DetachSpring)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DetachSpring)
- [Source](https://docs.baldursgate3.game/index.php?title=DetachSpring)
