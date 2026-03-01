export default function getData(setModalProps, platform, dimensions) {
    return [
        {
            href: null, 
            header : {
                headText: 'Mobile, 1-Player (v1)',
                icons: ['mobile-alt', 'user'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'mobile1v1',
                size: 'xl',
                dialogClass: 'GameMobile0', 
                contentClass: 'justify-content-center flex-row h-100'
            })
        },
        {
            href: null, 
            header : {
                headText: 'Mobile, 1-Player (𝜷-v2)',
                icons: ['mobile-alt', 'user'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'mobile1',
                size: 'xl',
                dialogClass: 'GameMobile1', 
                contentClass: 'justify-content-center flex-row h-100'
            })
        },
        {
            href: null, 
            disabled: platform !== 'desktop',
            header : {
                headText: 'Mobile, 2-Player (𝜷-v2)',
                icons: ['mobile-alt', 'user-friends'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'mobile2',
                size: 'xl',
                dialogClass: 'GameMobile2 mx-5',
                contentClass: 'justify-content-around flex-row h-100'
            })
        },
        {
            href: null, 
            disabled: platform === 'mobile', 
            header : {
                headText: 'Tablet, 1-Player (𝜷-v2)',
                icons: ['tablet-alt', 'user'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'tablet1',
                size: 'xl',
                dialogClass: 'GameTablet1',
                contentClass: 'justify-content-center flex-row h-100'
            })
        },
        {
            href: null, 
            disabled: dimensions && dimensions.w0 < 1200,
            header : {
                headText: 'Tablet, 2-Player (𝜷-v2)',
                icons: ['tablet-alt', 'user-friends'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'tablet2',
                size: 'xl',
                dialogClass: 'GameTablet2 mx-5',
                contentClass: 'justify-content-around flex-row h-100'
            })
        },
        {
            href: null, 
            disabled: platform !== 'desktop',
            header : {
                headText: 'Desktop, 1-Player (𝜷-v2)',
                icons: ['desktop', 'user'],
            },
            onClick: () => setModalProps({
                showing: true,
                bodyType: 'desktop1',
                size: 'xl',
                dialogClass: 'GameDesktop1', 
                contentClass: 'justify-content-center flex-row h-100'
            })
        },
    ]
}