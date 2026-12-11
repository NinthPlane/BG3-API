### Description

Same as [CanSee](CanSee.md) but instead of casting a new raycast to determine whether `_Source` can see `_Target`, it uses a cached raycast which is more efficient, but can return stale results as it updates in a deferred (one-frame-delayed) way in response to events (entity moved, became offstage, etc).

### Further Information

Use over [CanSee](CanSee.md) when it doesn’t matter that the result may be a bit out-of-date and you want to improve performance.

### Full Definitions

`query CanSeeCached((GUIDSTRING)_Source, (GUIDSTRING)_Target, [out](INTEGER)_Bool)`

### See Also

- [CanSee](CanSee.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanSeeCached)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanSeeCached)
- [Source](https://docs.baldursgate3.game/index.php?title=CanSeeCached)
