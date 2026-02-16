import { createContext, useContext, useLayoutEffect, useCallback, useState, useMemo, useRef, useReducer } from 'react'

//will contain names for promises still pending
const pending = new Set();

const LoadingContext = createContext();

export default function useLoading() {
    return useContext(LoadingContext)
}

export function LoadingProvider({ children }) {
    console.log('loading Provider Render')
    const [error, setError] = useState(null);
    const loaded = useRef({});

    const reducer = useCallback((prev, next) => {
        console.log('load Reducer')
        if (next === 0) {
            return null; //special case, signalling no more promises pending
        }
        if (!(next.promise instanceof Promise)) {
            setError(new Error('Load called without a promise'))
            return
        }
        if (!next.id) {
            setError(new Error('Load called without an identifier'))
            return;
        }
        pending.add(next.id);
        let processed = next.promise
            .then(result => {
                loaded.current[next.id] = result;
            })
            .catch(e => {
                setError(e)
            })
            .finally(() => {
                pending.delete(next.id);
            })
        if (prev instanceof Promise) {
            return Promise.all([prev, processed])
        }
        else return processed;
    }, [])

    const [loading, load] = useReducer(reducer, null);

    const status = useCallback(() => {
        // designed to be called during rendering phase of Tester, inside a Boundary
        if (pending.size > 0 && loading) {
            //added check to make sure loading is also defined, ran into race condition where
            // (1) some component called load
            // (2) next.id was added to pending, so pending.size > 0
            // (3) Boundary was being rendered, and status() called BEFORE 
            // (4) loading value actually updated
            // Because 3 happened before 4, without && loading, status() was throwing null, not a promise
            throw loading;
        }
    }, [loading])

    const errorCheck = useCallback(() => {
        //designed to be used in a lifecycle method, NOT during rendering
        if (error instanceof Error) {
            throw error
        }
    }, [error])

    const reset = useCallback(() => {
        //also designed to be used in a lifecycle method, NOT during rendering
        if (loading) {
            load(0)
        }
    }, [loading]);

    //could come back l8r, refactor so that it keeps track of multiple errors
    // also kind of ugly, two separate error states , one here and one in Error boundary
    const clearError = useCallback(() => {
        setError(null)
    }, []);

    return (
        <LoadingContext.Provider value={{
            loading,
            load,
            loaded,
            pending,
            status,
            reset,
            clearError,
            errorCheck
        }}>
            {children}
        </LoadingContext.Provider>
    )
}
