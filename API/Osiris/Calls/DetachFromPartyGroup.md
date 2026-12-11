### Description

Unchain player `_Character`, so that they will stop following other player characters.

### Further Information

- Will fail if `_Character` is not in a party.
- Will have no effect in `_Character` is already unchained.

### Full Definitions

`call DetachFromPartyGroup((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_DEN_HarpyMeal_VictimWalkToHarpy()
AND
DB_Players(_Player)
AND
HasActiveStatus(_Player, "LURING_SONG", 1)
AND
GetFlag(_HarpyMeal_Event_PlayerSuccumbedCharm, _Player, 1)
THEN
DetachFromPartyGroup(_Player); //player will be moved automatically with the StatusOverride behavior
```

### See Also

- [AttachToPartyGroup](AttachToPartyGroup.md)
- [InSamePartyGroup](../Queries/InSamePartyGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DetachFromPartyGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DetachFromPartyGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=DetachFromPartyGroup)
