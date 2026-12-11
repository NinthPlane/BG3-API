### Description

Returns the position of the `_Target`, with `_Y` being the vertical coordinate. It works on any kind of game object.

### Further Information

If `_Target` is an item and the item is inside the inventory of a character or a container, this call returns the position of the character/outermost container.

### Full Definitions

`query GetPosition((GUIDSTRING)_Target, [out](REAL)_X, [out](REAL)_Y, [out](REAL)_Z)`

### Example(s)

```
PROC
PROC_GEN_OrinsAbduction_PlayEffect_Teleport()
AND
GetPosition((CHARACTER)_Orin,_X,_Y,_Z)
THEN
PlayEffectAtPosition((EFFECTRESOURCEGUID)_VFX_Orin_Teleportation,_X,_Y,_Z);
```

### See Also

- [GetRotation](GetRotation.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=GetPosition)
