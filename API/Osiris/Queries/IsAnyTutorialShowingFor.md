### Description

Checks if any tutorial is currently being shown to a user who owns this character.

### Further Information

Important note: There’s some delay between calling [ShowTutorial](../Calls/ShowTutorial.md) and this actually returning true so you can’t use this immediately after calling ShowTutorial. Instead, add a tiny delay timer and then run the check.

Usually used to temporarily suppress showing another tutorial in order to not overwhelm the player.

You can’t ask if any particular tutorial is being shown.

### Full Definitions

`query IsAnyTutorialShowingFor((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsAnyTutorialShowingFor)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsAnyTutorialShowingFor)
- [Source](https://docs.baldursgate3.game/index.php?title=IsAnyTutorialShowingFor)
