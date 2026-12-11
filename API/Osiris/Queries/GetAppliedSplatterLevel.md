### Description

Check how much splatters of a specific type are currently displayed for a certain entity.

Parameters:

- `_Entity`: Entity you are checking.
- `_SplatterType`: Type of splatter you are interested in checking.
- `_SplatterLevel`: How much splatter of the specified `_SplatterType` is on your `_Entity`.

### Further Information

- Supported `SPLATTERTYPE` types are: `Blood`, `Bruise`, `Dirt` and `Sweat`.
- `_SplatterLevel` gives you an approximation on how much “splatter” is on the entity using the `AMOUNT` type. Supported `AMOUNT` types are (in ascending order): `NONE = 0`, `BARELY = 1`, `SOME = 2`, `HALF = 3`, `LOTS = 4`, `MOST = 5`, `ALL = 6`.

### Full Definitions

`query GetAppliedSplatterLevel((GUIDSTRING)_Entity, (SPLATTERTYPE)_SplatterType, [out](QUANTITY)_SplatterLevel)`

### Example(s)

```
PROC
PROC_DialogFlagSetup((DIALOGRESOURCE)_Circus_Checkpoint, _,_,_, _Player)
AND
GetAppliedSplatterLevel(_Player, SPLATTERTYPE.Blood, _SplatterLevel)
AND
DB_WYR_Circus_SplattersLevels(_SplatterLevel)
THEN
DB_WYR_Circus_PlayerSplatterFlags((FLAG)_Circus_Checkpoint_State_Bloodied, (CHARACTER)_Player);
```

### See Also

- [RemoveSplatters](../Calls/RemoveSplatters.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetAppliedSplatterLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetAppliedSplatterLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=GetAppliedSplatterLevel)
