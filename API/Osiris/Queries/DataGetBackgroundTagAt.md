### Description

Return the name of a Tag from the list of “Background Tags” at `_Index` position - tags that show a character’s Background.

### Full Definitions

`query DataGetBackgroundTagAt((CHARACTER)_Origin, (INTEGER)_Index, [out](TAG)_BackgroundTag)`

### Example(s)

```
PROC
PROC_GLO_DataGetOriginTags((CHARACTER)_Origin)
AND
DataGetBackgroundTagCount(_Origin,_Count)
AND
QRY_DoNTimes(_Count)
AND
DB_QRY_RTN_DoNTimes(_Index)
AND
DataGetBackgroundTagAt(_Origin,_Index,_BackgroundTag)
THEN
SetTag(_Origin,_BackgroundTag);
```

### See Also

- [DataGetBackgroundTagCount](DataGetBackgroundTagCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetBackgroundTagAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetBackgroundTagAt)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetBackgroundTagAt)
