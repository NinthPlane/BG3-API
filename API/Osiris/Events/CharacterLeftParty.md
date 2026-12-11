### Description

Thrown when `_Character` has left the party.

### Further Information

Can be triggered when a party summoned creature disappears, removing a character through [RemovePartyFollower](../Calls/RemovePartyFollower.md) or [RemoveAllPartyFollowers](../Calls/RemoveAllPartyFollowers.md), or when a party follower dies or making a player into an NPC with [MakeNPC](../Calls/MakeNPC.md).

### Full Definitions

`event CharacterLeftParty((CHARACTER)_Character)`

### Example(s)

```
IF
CharacterLeftParty(_DrowCommander)
AND
DB_GlobalFlag(_MintharaFate_State_Waiting)
THEN
PROC_RemoveAllDialogEntriesForSpeaker(_DrowCommander);
DB_Dialogs(_DrowCommander, _MintharaFate_Drow);
```

### See Also

- [CharacterJoinedParty](CharacterJoinedParty.md)
- [AddPartyFollower](../Calls/AddPartyFollower.md)
- [MakePlayer](../Calls/MakePlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterLeftParty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterLeftParty)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterLeftParty)
