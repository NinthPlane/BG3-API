### Description

Call in response to [RequestPickpocket](../Events/RequestPickpocket.md) to tell code whether the pickpocket attempt should succeed or fail.

### Further Information

- If not called at all, then after one second code will assume the corresponding pickpocket request failed.
- See [RequestPickpocket](../Events/RequestPickpocket.md).

### Full Definitions

`call StartPickpocket((CHARACTER)_Player, (CHARACTER)_NPC, (INTEGER)_Success)`

### See Also

- [CharacterPickpocketFailed](../Events/CharacterPickpocketFailed.md)
- [CharacterPickpocketSuccess](../Events/CharacterPickpocketSuccess.md)
- [RequestPickpocket](../Events/RequestPickpocket.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartPickpocket)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartPickpocket)
- [Source](https://docs.baldursgate3.game/index.php?title=StartPickpocket)
