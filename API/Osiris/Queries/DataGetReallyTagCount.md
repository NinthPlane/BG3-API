### Description

Get the total number of “Really Tags” - tags that show who this character is really, ignoring any disguises or shapeshifting.

### Further Information

These tags usually show the race of a character or if they are the Origin character.

### Full Definitions

`query DataGetReallyTagCount((CHARACTER)_Origin, [out](INTEGER)_Count)`

### Example(s)

```
PROC
PROC_GLO_DataGetOriginTags((CHARACTER)_Origin)
AND
DataGetReallyTagCount(_Origin,_Count)
AND
QRY_DoNTimes(_Count)
AND
DB_QRY_RTN_DoNTimes(_Index)
AND
DataGetReallyTagAt(_Origin,_Index,_ReallyTag)
THEN
DB_OriginReallyTags(_Origin,_ReallyTag);
SetTag(_Origin,_ReallyTag);
```

### See Also

- [DataGetGodTagAt](DataGetGodTagAt.md)
- [DataGetGodTagCount](DataGetGodTagCount.md)
- [DataGetBackgroundTagCount](DataGetBackgroundTagCount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DataGetReallyTagCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DataGetReallyTagCount)
- [Source](https://docs.baldursgate3.game/index.php?title=DataGetReallyTagCount)
