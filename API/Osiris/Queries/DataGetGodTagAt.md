### Description

Return the name of a Tag from the list of “God Tags” at `_Index` position - tags that show gods that the character worships.

### Full Definitions

`query DataGetGodTagAt((CHARACTER)_Origin, (INTEGER)_Index, [out](TAG)_GodTag)`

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

- [DataGetGodTagCount](DataGetGodTagCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetGodTagAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetGodTagAt)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetGodTagAt)
