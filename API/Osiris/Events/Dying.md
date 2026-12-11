### Description

An event sent when a `_Character` is progressing to the state of “Dead”, but has not yet reached this. Useful to intercept something that needs to be established before the character dies, but has not yet reached that state.

### Further Information

This is not the same as being at Death’s Door - It is specifically when the character is for all intents and purposes a dead character, just in the process of becoming one.

### Full Definitions

`event Dying((CHARACTER)_Character)`

### Example(s)

```
IF
Dying(_Character)
THEN
PlayEffectAtPosition(_VFXName, _X, _Y, _Z, _Scale);
```

### See Also

- [IsDead](../Queries/IsDead.md)
- [Died](Died.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Dying)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Dying)
- [Source](https://docs.baldursgate3.game/index.php?title=Dying)
