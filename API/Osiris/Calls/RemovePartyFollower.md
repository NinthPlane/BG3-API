### Description

Remove `_Follower` as a party follower of player-controlled character `_Leader`.

### Further Information

- The non player character will resume its behaviors, and regain its relationships as before it was a party follower.
- Removing a party follower with call `RemovePartyFollower` will result in event [CharacterLeftParty](../Events/CharacterLeftParty.md)**.**
- For more information on party followers see call [AddPartyFollower](AddPartyFollower.md).

### Full Definitions

`call RemovePartyFollower((CHARACTER)_Follower, (CHARACTER)_Leader)`

`proc PROC_RemovePartyFollower((CHARACTER)_Follower)`

### See Also

- [AddPartyFollower](AddPartyFollower.md)
- [RemoveAllPartyFollowers](RemoveAllPartyFollowers.md)
- [FollowerCantUseItem](../Events/FollowerCantUseItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemovePartyFollower)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemovePartyFollower)
- [Source](https://docs.baldursgate3.game/index.php?title=RemovePartyFollower)
