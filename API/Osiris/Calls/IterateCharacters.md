### Description

Causes entity event `_Event` to be thrown for every character in the current level. Once the last such character has been iterated, an additional entity event `_CompletionEvent` will be thrown for object `NULL_00000000-0000-0000-0000-000000000000`, so that you can perform any necessary clean-up or finalize processing.

### Further Information

As mentioned in the description, this will only iterate over characters.

### Full Definitions

`call IterateCharacters((STRING)_Event, (STRING)_CompletionEvent)`

### See Also

- [IterateCharactersAround](IterateCharactersAround.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateCharacters)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateCharacters)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateCharacters)
