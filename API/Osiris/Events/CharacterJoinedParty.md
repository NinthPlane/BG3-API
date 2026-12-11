### Description

Thrown when `_Character` has joined the party.

### Further Information

Can be triggered by casting a summon spell, adding a character through [AddPartyFollower](../Calls/AddPartyFollower.md) or making an NPC into a player with [MakePlayer](../Calls/MakePlayer.md).

### Full Definitions

`event CharacterJoinedParty((CHARACTER)_Character)`

### Example(s)

```
IF
CharacterJoinedParty(_DrowCommander)
AND
DB_GlobalFlag(_MintharaFate_State_Following)
THEN
PROC_RemoveAllDialogEntriesForSpeaker(_DrowCommander);
DB_Dialogs(_DrowCommander, _MintharaFate_DrowFollowing);
```

### See Also

- [CharacterLeftParty](CharacterLeftParty.md)
- [AddPartyFollower](../Calls/AddPartyFollower.md)
- [MakePlayer](../Calls/MakePlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterJoinedParty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterJoinedParty)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterJoinedParty)
