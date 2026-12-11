### Description

Connects a physics-based spring object to another object.

Attaches the `_AttachedBone` of `_SpringObject`, to the `_AttachToBone` of the `_AttachToObject`

### Further Information

This is mainly used for chains.

### Full Definitions

`call AttachSpring((GUIDSTRING)_SpringObject, (STRING)_AttachedBone, (GUIDSTRING)_AttachToObject, (STRING)_AttachToBone)`

### Example(s)

```
PROC
PROC_SetValeriaChained(1)
THEN
NOT DB_ValeriaFreed(1);
ClearFlag(_State_FreedValeria);
AttachSpring(_Baptism_Chain01_Spring,"Dummy_Attach_01",_HollyphantDetective,"Ankle_R");
AttachSpring(_Baptism_Chain01_Spring,"Dummy_Attach_02",_Baptism_Chain01,"Dummy_Pos_01");
SetOnStage(_Baptism_Chain01_Spring,1);
```

### See Also

- [DetachSpring](DetachSpring.md)
- [ClearSpring](ClearSpring.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttachSpring)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttachSpring)
- [Source](https://docs.baldursgate3.game/index.php?title=AttachSpring)
