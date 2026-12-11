### Description

Blocks/Unblocks dismiss of a companion/hireling `_Character` by the Code to make room for a new avatar when a player joins the game.

### Further Information

- On BG3 to be dismissible, by design a companion/hireling must be: able to talk, not in a danger or blocked zone.
- `SetBlockDismiss` doesn’t work on avatars and as such doesn’t affect [DismissAvatar](DismissAvatar.md).

### Full Definitions

`call SetBlockDismiss((CHARACTER)_Character, (INTEGER)_IsBlocked)`

### Example(s)

```
IF
DB_Players(_Companion)
AND
NOT DB_Avatars(_Companion)
AND
NOT DB_BlockDismissable(_Companion)
AND
DB_CantTalk(_Companion)
THEN
DB_BlockDismissable(_Companion);
SetBlockDismiss(_Companion,1);
```

### See Also

- [DismissAvatar](DismissAvatar.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetBlockDismiss)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetBlockDismiss)
- [Source](https://docs.baldursgate3.game/index.php?title=SetBlockDismiss)
