### Description

Get the total number of “God Tags” - tags that show gods that the character worships.

### Full Definitions

`query DataGetGodTagCount((CHARACTER)_Origin, [out](INTEGER)_Count)`

### Example(s)

```
PROC
PROC_GLO_DataGetOriginTags((CHARACTER)_Origin)
AND
DataGetGodTagCount(_Origin,_Count)
AND
QRY_DoNTimes(_Count)
AND
DB_QRY_RTN_DoNTimes(_Index)
AND
DataGetGodTagAt(_Origin,_Index,_GodTag)
THEN
SetTag(_Origin,_GodTag);
```

### See Also

- [DataGetGodTagAt](DataGetGodTagAt.md)
- [DataGetReallyTagCount](DataGetReallyTagCount.md)
- [DataGetBackgroundTagCount](DataGetBackgroundTagCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetGodTagCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetGodTagCount)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetGodTagCount)
