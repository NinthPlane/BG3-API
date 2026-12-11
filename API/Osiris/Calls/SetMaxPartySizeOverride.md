### Description

Overrides the default party size.

### Further Information

In BG 3 maximum party size is set to 4, but you can temporarily change it by using this call (for example, limit it to 2 members for a tutorial).

### Full Definitions

`call SetMaxPartySizeOverride((INTEGER)_PartySizeOverride)`

### Example(s)

```
PROC
PROC_TUT_Helm_EndTutorial()
AND
DB_TUT_Start_InitialPartySizeAfterTUT(_Max)
THEN
SetMaxPartySizeOverride(_Max);
NOT DB_TUT_Start_InitialPartySizeAfterTUT(_Max);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetMaxPartySizeOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetMaxPartySizeOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=SetMaxPartySizeOverride)
