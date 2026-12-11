### Description

Throws a event [UserMakeWar](../Events/UserMakeWar.md)(**`_UserIDOfSource`**, **`_UserIDOfTarget`**, **1**) event. The `_IgnoreVote` parameter is currently ignored.

### Further Information

- If `_Source` or `_Target` is invalid or not currently a player character, nothing will happen.
- If both characters are controlled by the same user, this will not have any effect.
- This call does not do anything besides throwing the aforementioned [UserMakeWar](../Events/UserMakeWar.md) event. There is currently no support in story to do anything in reaction to that event, because the main BG3 campaign does not support multiple parties (the game engine still does).

### Full Definitions

`call MakeWar((CHARACTER)_Source, (CHARACTER)_Target, (INTEGER)_IgnoreVote)`

### See Also

- [UserMakeWar](../Events/UserMakeWar.md)
- [MakePeace](MakePeace.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MakeWar)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MakeWar)
- [Source](https://docs.baldursgate3.game/index.php?title=MakeWar)
