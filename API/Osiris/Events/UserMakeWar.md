### Description

Thrown when one user declares war on or make peace with another user via the UI, or in reaction to [MakeWar](../Calls/MakeWar.md) or [MakePeace](../Calls/MakePeace.md).

##### Parameters

- `_SourceUserID`: The user that declared war/made peace, or the first parameter of [MakeWar](../Calls/MakeWar.md)/[MakePeace](../Calls/MakePeace.md).
- `_TargetUserID`: The user on whom war was declared or with whom peace was made, or the second parameter of [MakeWar](../Calls/MakeWar.md)/[MakePeace](../Calls/MakePeace.md).
- `_War`: `1` if war was declared, `0` if peace was made.

### Further Information

- At any point in the game, users can decide to start combat with the characters of another user. This is called "making war". The act of making war with another user does not mean that the party gets split. The users' characters remain in the same party, but will be hostile towards each other. On top of that the users that are at war will lock their inventories and will not share those with the party anymore.

### Full Definitions

`event UserMakeWar((INTEGER)_SourceUserID, (INTEGER)_TargetUserID, (INTEGER)_War)`

### See Also

- [MakePeace](../Calls/MakePeace.md)
- [MakeWar](../Calls/MakeWar.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserMakeWar)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserMakeWar)
- [Source](https://docs.baldursgate3.game/index.php?title=UserMakeWar)
