import React from 'react';

const SeatMap = ({ seats, selectedSeats, onToggle }) => {
    // Group seats by row for easier rendering
    const rows = {};
    seats.forEach(seat => {
        const row = seat.seatNumber.charAt(0);
        if (!rows[row]) rows[row] = [];
        rows[row].push(seat);
    });

    return (
        <div className="seat-map-container">
            <h3>Select Seats</h3>
            <div className="screen-indicator">SCREEN THIS WAY</div>
            <div className="seat-grid">
                {Object.keys(rows).sort().map(rowKey => (
                    <div key={rowKey} className="seat-row">
                        <span className="row-label">{rowKey}</span>
                        {rows[rowKey].sort((a, b) => parseInt(a.seatNumber.substring(1)) - parseInt(b.seatNumber.substring(1))).map((seat, index) => {
                            const isBooked = seat.status === 'booked';
                            const isSelected = selectedSeats.includes(seat.seatNumber);
                            const seatNum = parseInt(seat.seatNumber.substring(1));

                            return (
                                <React.Fragment key={seat.seatNumber}>
                                    {seatNum === 11 && <div className="seat-gap"></div>}
                                    <button
                                        className={`seat-item ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                                        onClick={() => !isBooked && onToggle(seat.seatNumber)}
                                        disabled={isBooked}
                                        title={seat.seatNumber}
                                    >
                                        {seatNum}
                                    </button>
                                </React.Fragment>
                            );
                        })}
                    </div>
                ))}
            </div>

            <div className="seat-legend">
                <div className="legend-item"><span className="seat-item available"></span> Available</div>
                <div className="legend-item"><span className="seat-item selected"></span> Selected</div>
                <div className="legend-item"><span className="seat-item booked"></span> Booked</div>
            </div>
        </div>
    );
};

export default SeatMap;
