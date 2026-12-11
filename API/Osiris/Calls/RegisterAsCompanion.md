### Description

Tell code that the player has encountered the companion `_Character` and recruited them by either including them in the party of `_Recruiter`, or by sending them to camp.

### Further Information

- if `_Character` is an NPC, this makes them get long rest effects when a long rest is performed.
- if `_Recruiter` is a player character and `_Character` is a party character that cannot be manually reassigned to a different user (summon, party follower), then whenever `_Recruiter` is assigned to a different user, `_Character` will also be reassigned to that same user.

### Full Definitions

`call RegisterAsCompanion((CHARACTER)_Character, (CHARACTER)_Recruiter)`

### See Also

- [UnregisterAsCompanion](UnregisterAsCompanion.md)
- [ForceDismissCompanion](../Events/ForceDismissCompanion.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RegisterAsCompanion)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RegisterAsCompanion)
- [Source](https://docs.baldursgate3.game/index.php?title=RegisterAsCompanion)
