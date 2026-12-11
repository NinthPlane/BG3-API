### Description

Returns whether `_Character` is currently in a party.

### Full Definitions

`query IsPartyMember((CHARACTER)_Character, (INTEGER)_IncludeNotControlable, [out](INTEGER)_Bool)`

### Example(s)

```
IF
UseStarted(_Player, _TavernInvestigation_Obstruction)
AND
IsInTrigger(_Player, _TavernInvestigation_Obstruction_SimpleClear, 0)
AND
DB_CantTalk(_Player)
AND
GetFlag(_State_TriedOnce, (GUIDSTRING)_Player, 0)
AND
IsPartyMember((CHARACTER)_Player, 1, 1)
THEN
RequestActiveRoll(_Player, _TavernInvestigation_Obstruction, "Athletics", (DIFFICULTYCLASS)_DC_Legacy_15, "TavernInvestigation_RollSuccess");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsPartyMember)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsPartyMember)
- [Source](https://docs.baldursgate3.game/index.php?title=IsPartyMember)
