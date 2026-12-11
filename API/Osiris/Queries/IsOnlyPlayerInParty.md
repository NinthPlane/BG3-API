### Description

- Sets `_Bool` to 1 if `_Character` is the only player in their party, or 0 if they are not.

### Further Information

- Player is any avatar or companion, meaning `_Character` will still be considered the only player even if they have party followers or summons.
- Technically the engine supports multiple parties, but BG3 has been designed to only have 1 party exist at the same time. Because of this, the query will function the same as [IsOnlyPlayer](IsOnlyPlayer.md)

### Full Definitions

`query IsOnlyPlayerInParty((CHARACTER)_Character, [out](INTEGER)_Bool)`

### See Also

- [IsOnlyPlayer](IsOnlyPlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsOnlyPlayerInParty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsOnlyPlayerInParty)
- [Source](https://docs.baldursgate3.game/index.php?title=IsOnlyPlayerInParty)
