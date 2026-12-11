### Description

Get the total number of “Background Tags” - tags that show a character’s Background.

### Full Definitions

`query DataGetBackgroundTagCount((CHARACTER)_Origin, [out](INTEGER)_Count)`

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

- [DataGetGodTagAt](DataGetGodTagAt.md)
- [DataGetGodTagCount](DataGetGodTagCount.md)
- [DataGetReallyTagCount](DataGetReallyTagCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetBackgroundTagCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetBackgroundTagCount)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetBackgroundTagCount)
