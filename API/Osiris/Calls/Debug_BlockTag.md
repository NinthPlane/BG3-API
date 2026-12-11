### Description

Blocks or unblocks with `_Block` the ability to set a specific `_Tag` on an `_Target` entity.

Parameters:

- `_Target`: entity for which we want to block a specific tag.
- `_Tag`: which tag we want to block.
- `_Block`: enable or disable blocking the tag.

### Full Definitions

`call Debug_BlockTag((GUIDSTRING)_Target, (TAG)_Tag, (INTEGER)_Block)`

### Example(s)

```
IF
FlagSet(_Flag,_Entity,_)
AND
DB_Debug_BlockTagFlag(_Tag,_Flag)
THEN
Debug_BlockTag(_Entity,_Tag,1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Debug_BlockTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Debug_BlockTag)
- [Source](https://docs.baldursgate3.game/index.php?title=Debug_BlockTag)
