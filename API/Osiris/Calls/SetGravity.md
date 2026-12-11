### Description

Sets gravity type of item `_Item` to `_GravityType` (**Enabled, Disabled, DisabledUntilMove**). \_Instigator points to a character whose actions led to the gravity changing.

### Full Definitions

`call SetGravity((ITEM)_Item, (GRAVITYTYPE)_GravityType, (GUIDSTRING)_Instigator)`

`call SetGravity((ITEM)_Item, (GRAVITYTYPE)_GravityType)`

### Example(s)

```
PROC
PROC_CHA_DestroyPillar((CHARACTER)_Attacker)
AND
QRY_OnlyOnce("CHA_PillarFall")
THEN
SetGravity(_Fissure_Boulder, GRAVITYTYPE.Enabled);
PlaySound(_Fissure_Boulder, "Fissure_Boulder_Fall");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetGravity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetGravity)
- [Source](https://docs.baldursgate3.game/index.php?title=SetGravity)
