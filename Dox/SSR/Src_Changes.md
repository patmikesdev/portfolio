Made some changes to src while trying to implement SSR,
1. FIRST, in Layout Context Provider
```js
    //toying around with implementing some SSR, 
    //kept running into problem where I'd written bulk of src code only for CSR
    //Assumed all of the DOM APIs would be available, like window, new Image, etc
    //for SSR, had to wait to before accessing any of these APIs until it had been mounted on client
    const [DOM_Available, setDOM_Available] = useState(process.env.__SSR__ ? false : true);
    useLayoutEffect(() => {
        if (typeof window !== 'undefined') setDOM_Available(true)
    }) //trying to have this run not just on the serverside render, but also on the hydration render?

    //...other changes in here to make sure nothing used window before DOM_Available

    return (
        <LayoutContext.Provider value={{
            dimensions,
            touchScreen,
            orientation,
            platform,
            DOM_Available
        }}>
```

2. In Resusable Img Hook, couldn't access new Image constructor before DOM_Available
```js
    // const img = useRef(new Image()) //version pre SSR
    const { DOM_Available } = useLayout(); 
    const img = useRef(DOM_Available ? new Image() : null) 

    //.....

     useEffect(() => {
        if (!DOM_Available) return; 
        if (!img.current) img.current = new Image(); 
        img.current.src = src;
        img.current.onload = e => {
            setLoaded(true)
        }
    }, [DOM_Available])
```

3. in Navbar, 
```js
    // line ~65
    <Nav className={`.... ${DOM_Available && window.innerWidth >= 768 ? 'largeDropdownFont' : ""}`}>
```