### Description

Returns whether `_Source` can see `_Target`. This call takes sneaking into account. Additionally, if `_Source` is an NPC or a summon, and `_Target` is also a character, this query registers a temporary event generator for that pair to throw event Saw and event LostSightOf events.

### Full Definitions

`query CanSee((GUIDSTRING)_Source, (GUIDSTRING)_Target, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DB_Sees(_Player, _Brother)
AND
DB_Players(_Player)
AND
DB_HAG_HagAmbush_Brothers_DiedAfterLongRest(_Brother)
AND
CanSee(_Player, _Brother, 1)
AND
DB_GlobalFlag((FLAG)_Confrontation_PlayerSidedBrothers)
AND
QRY_OncePerUserAndNearbyPlayers(_Player, "FoundBrothersAfterLongRest")
THEN
StartVoiceBark(_VB_FoundBrothersAfterLongRest, _Player);
```

### See Also

- [HasLineOfSight](HasLineOfSight.md)
- [Saw](../Events/Saw.md)
- [LostSightOf](../Events/LostSightOf.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanSee)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanSee)
- [Source](https://docs.baldursgate3.game/index.php?title=CanSee)
