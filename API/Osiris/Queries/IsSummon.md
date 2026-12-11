### Description

Returns whether `_PotentialSummon` is a summon.

### Further Information

Summons can be player-controlled or not.

Summons can also be distinguished by the fact that hey have the **SUMMON** tag.

If you wish to know whether a summon is *player-controlled*, also check [IsPlayer](IsPlayer.md).

### Full Definitions

`query IsSummon((GUIDSTRING)_PotentialSummon, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_END_BrainBattle_CheckRemoveFollower((GUIDSTRING)_Character)
AND
IsCharacter(_Character, 1)
AND
IsSummon((CHARACTER)_Character, 1)
THEN
SetOnStage(_Character, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsSummon)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsSummon)
- [Source](https://docs.baldursgate3.game/index.php?title=IsSummon)
