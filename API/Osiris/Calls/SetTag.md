### Description

Sets the `_Tag` on the `_Target`.

### Full Definitions

`call SetTag((GUIDSTRING)_Target, (TAG)_Tag)`

### Example(s)

```
PROC
PROC_ArabellasPowers_InitArabella()
THEN
RemoveHarmfulStatuses(_ParentA);
PROC_SetOnStage(_ParentA, 1);
SetTag(_ParentA, (TAG)_SHADOW_CURSE_IMMUNE);
TeleportTo(_ParentA,_ParentAPoint,"ParentATeleport");
Use(_ParentA,_ParentABed,1,1,"CorpseTender_UsedBed");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTag)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTag)
