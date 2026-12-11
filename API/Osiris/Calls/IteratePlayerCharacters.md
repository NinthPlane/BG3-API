### Description

Iterates over all characters in that are in any party, and throws the event `_Event` for every one of them.

### Further Information

Since only player characters can be in parties, and since all player characters are guaranteed to be in a party, the practical upshot is that this call sends **`_Event`** to all current player characters.

### Full Definitions

`call IteratePlayerCharacters((STRING)_Event, (STRING)_CompletionEvent)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IteratePlayerCharacters)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IteratePlayerCharacters)
- [Source](https://docs.baldursgate3.game/index.php?title=IteratePlayerCharacters)
