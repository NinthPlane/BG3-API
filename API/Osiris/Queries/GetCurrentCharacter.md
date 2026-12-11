### Description

Returns the one character the provided user is currently controlling.

Example: Player party consists of Wyll (avatar), Karlach (companion) and a summoned Skeleton. The player decided to directly control Karlach. The query is now returning the Karlach entity.

- `_User` parameter refers to `UserID` which can be obtained via [GetReservedUserID](GetReservedUserID.md).

### Full Definitions

`query GetCurrentCharacter((INTEGER)_User, [out](CHARACTER)_Character)`

### See Also

- [GetReservedUserID](GetReservedUserID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetCurrentCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetCurrentCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=GetCurrentCharacter)
