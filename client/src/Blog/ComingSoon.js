import Card from '#Components/Card'
import Spinner from '#Components/Spinner'

const header = {
    headText: 'Developer Blog',
    icon: 'blog',
    w0: 39,
    h0: 50,
}

export default function ComingSoon() {
    return (
        <Card header={header} classString="h-100">
            <div className="w-100">
                <div>
                    <Spinner options={{ lineWidth: 3, petals: 9, tailLength: 'short', radius: 50, persist: true, counterSpin: true }} />
                </div>
                <div className="text-center mt-4 rocky">
                    <h3 style={{ color: 'var(--spark)' }}>Coming Soon</h3>
                    <p style={{ color: 'var(--light)' }}>Blog articles are on their way. Check back later!</p>
                </div>
            </div>
        </Card>
    )
}
