### Description

Remove all party followers from player-controlled character `_Character`.

### Further Information

- The non player characters will resume their behaviors, and regain their relationships as before they were a party follower.
- Removing party followers with call `RemoveAllPartyFollowers` will result in [CharacterLeftParty](../Events/CharacterLeftParty.md) being fired for every character that has been removed from the party.
- For more information on party followers see call [AddPartyFollower](AddPartyFollower.md).

### Full Definitions

`call RemoveAllPartyFollowers((CHARACTER)_Character)`

### Example(s)

At the end of the game, all party followers are removed from all players.

```
PROC
PROC_DominationCompleted((CHARACTER)_Character)
AND
DB_Players(_Player)
THEN
RemoveAllPartyFollowers(_Player);
```

### See Also

- [AddPartyFollower](AddPartyFollower.md)
- [RemovePartyFollower](RemovePartyFollower.md)
- [FollowerCantUseItem](../Events/FollowerCantUseItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveAllPartyFollowers)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveAllPartyFollowers)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveAllPartyFollowers)
