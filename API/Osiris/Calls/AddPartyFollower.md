### Description

Turns `_Follower` into a party follower of player-controlled character `_Leader`.

### Further Information

- Party followers are characters who are attached to the party and over whom the players have a limited degree of control, comparable to a summon, but who are not truly player characters. This can be useful if the character is expected to follow the party and fight alongside them without becoming a player character.
- A party follower of a player character can be identified by the fact that a small version of their icon becomes attached to the top of the icon of the player they follow. The controlling player can select the party follower, move them around and fight with them, but not perform many other interactions such as using items or go to camp.
- Adding a party follower with this call will result in a [CharacterJoinedParty](../Events/CharacterJoinedParty.md) event.

### Full Definitions

`call AddPartyFollower((CHARACTER)_Follower, (CHARACTER)_Leader)`

### See Also

- [RemovePartyFollower](RemovePartyFollower.md)
- [RemoveAllPartyFollowers](RemoveAllPartyFollowers.md)
- [FollowerCantUseItem](../Events/FollowerCantUseItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddPartyFollower)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddPartyFollower)
- [Source](https://docs.baldursgate3.game/index.php?title=AddPartyFollower)
