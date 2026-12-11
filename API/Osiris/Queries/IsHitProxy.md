### Description

Check if `_ProxyObject` is a Hit Proxy entity or not.

- `_IsProxy`: 0 for false, 1 for true.

### Full Definitions

`query IsHitProxy((GUIDSTRING)_ProxyObject, [out](INTEGER)_IsProxy)`

### Example(s)

```
PROC
PROC_Combat_Dragon_TryAttachProxy((CHARACTER)_ProxyOwner, (CHARACTER)_Proxy)
AND
IsHitProxy(_Proxy, 0)
THEN
AttachHitProxy(_ProxyOwner,_Proxy);
```

### See Also

- [HitProxy](../Events/HitProxy.md)
- [GetHitProxyOwner](GetHitProxyOwner.md)
- [IsHitProxyOwner](IsHitProxyOwner.md)
- [AttachHitProxy](../Calls/AttachHitProxy.md)
- [DetachHitProxy](../Calls/DetachHitProxy.md)
- [DetachAllHitProxies](../Calls/DetachAllHitProxies.md)
- [IterateHitProxies](../Calls/IterateHitProxies.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsHitProxy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsHitProxy)
- [Source](https://docs.baldursgate3.game/index.php?title=IsHitProxy)
