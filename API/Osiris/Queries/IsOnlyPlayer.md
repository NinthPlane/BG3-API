### Description

- Sets `_Bool` to 1 if `_Character` is the only player, or 0 if they are not.

### Further Information

- Player is any avatar or companion, meaning `_Character` will still be considered the only player even if they have party followers or summons.

### Full Definitions

`query IsOnlyPlayer((CHARACTER)_Character, [out](INTEGER)_Bool)`

### See Also

- [IsOnlyPlayerInParty](IsOnlyPlayerInParty.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsOnlyPlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsOnlyPlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=IsOnlyPlayer)
