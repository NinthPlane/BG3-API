### Description

This call iterates over every HitProxy from `_OwnerObject`, throwing an [EntityEvent](../Events/EntityEvent.md) for every HitProxy object. Once the procedure finishes to iterate, `_CompletionEvent` will be called.

### Full Definitions

`call IterateHitProxies((GUIDSTRING)_OwnerObject, (STRING)_Event, (STRING)_CompletionEvent)`

### See Also

- [HitProxy](../Events/HitProxy.md)
- [GetHitProxyOwner](../Queries/GetHitProxyOwner.md)
- [IsHitProxy](../Queries/IsHitProxy.md)
- [IsHitProxyOwner](../Queries/IsHitProxyOwner.md)
- [AttachHitProxy](AttachHitProxy.md)
- [DetachHitProxy](DetachHitProxy.md)
- [DetachAllHitProxies](DetachAllHitProxies.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateHitProxies)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateHitProxies)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateHitProxies)
