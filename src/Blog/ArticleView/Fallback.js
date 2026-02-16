import Card from '#Components/Card'
import Spinner from '#Components/Spinner'

export default function Fallback({ header }) {
    return (
        <div className="px-3">
            <div className="px-3">
                <Card className="" style={{ minHeight: '87vh' }} header={header}>
                    <Spinner options={{ lineWidth: 3, petals: 9, tailLength: 'short', radius: 50, persist: true, counterSpin: true, }}></Spinner>
                </Card>
            </div>
        </div>
    )
}