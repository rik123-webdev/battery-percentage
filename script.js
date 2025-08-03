document.addEventListener('DOMContentLoaded', function() {
    const batteryLevel = document.getElementById('battery-level');
    const percentageText = document.getElementById('percentage');
    const chargingStatus = document.getElementById('charging-status');
    const dischargeTime = document.getElementById('discharge-time');
    const chargeTime = document.getElementById('charge-time');
    const healthText = document.getElementById('health');
    const technologyText = document.getElementById('technology');
    const voltageText = document.getElementById('voltage');
    const cyclesText = document.getElementById('cycles');

    // Check if the Battery Status API is supported
    if ('getBattery' in navigator) {
        navigator.getBattery().then(function(battery) {
            updateBatteryInfo(battery);

            // Add event listeners for battery changes
            battery.addEventListener('levelchange', function() {
                updateBatteryLevel(battery);
            });

            battery.addEventListener('chargingchange', function() {
                updateChargingStatus(battery);
            });

            battery.addEventListener('chargingtimechange', function() {
                updateChargeTime(battery);
            });

            battery.addEventListener('dischargingtimechange', function() {
                updateDischargeTime(battery);
            });
        });
    } else {
        // API not supported
        percentageText.textContent = "API not supported";
        chargingStatus.textContent = "Battery Status API is not supported in your browser";
    }

    function updateBatteryInfo(battery) {
        updateBatteryLevel(battery);
        updateChargingStatus(battery);
        updateChargeTime(battery);
        updateDischargeTime(battery);

        // Additional battery information (not all browsers support these)
        if (battery.health) {
            healthText.textContent = battery.health;
        } else {
            healthText.textContent = "Unknown";
        }

        if (battery.technology) {
            technologyText.textContent = battery.technology;
        } else {
            technologyText.textContent = "Unknown";
        }

        if (battery.voltage) {
            voltageText.textContent = battery.voltage + " V";
        } else {
            voltageText.textContent = "Unknown";
        }

        if (battery.cycleCount) {
            cyclesText.textContent = battery.cycleCount;
        } else {
            cyclesText.textContent = "Unknown";
        }
    }

    function updateBatteryLevel(battery) {
        const level = battery.level * 100;
        percentageText.textContent = Math.round(level) + "%";
        batteryLevel.style.height = level + "%";

        // Change color based on battery level
        if (level <= 20) {
            batteryLevel.style.backgroundColor = "var(--low-battery)";
        } else if (battery.charging) {
            batteryLevel.style.backgroundColor = "var(--charging-color)";
        } else {
            batteryLevel.style.backgroundColor = "var(--primary-color)";
        }
    }

    function updateChargingStatus(battery) {
        if (battery.charging) {
            chargingStatus.textContent = "⚡ Charging";
            chargingStatus.style.color = "var(--charging-color)";
            batteryLevel.classList.add('charging');

            // Change battery color to yellow when charging
            batteryLevel.style.backgroundColor = "var(--charging-color)";
        } else {
            chargingStatus.textContent = "Not charging";
            chargingStatus.style.color = "var(--text-color)";
            batteryLevel.classList.remove('charging');

            // Revert battery color based on level
            const level = battery.level * 100;
            if (level <= 20) {
                batteryLevel.style.backgroundColor = "var(--low-battery)";
            } else {
                batteryLevel.style.backgroundColor = "var(--primary-color)";
            }
        }
    }

    function updateDischargeTime(battery) {
        if (battery.dischargingTime === Infinity) {
            dischargeTime.textContent = "";
        } else {
            const hours = Math.floor(battery.dischargingTime / 3600);
            const minutes = Math.floor((battery.dischargingTime % 3600) / 60);
            dischargeTime.textContent = `Time remaining: ${hours}h ${minutes}m`;
        }
    }

    function updateChargeTime(battery) {
        if (battery.chargingTime === Infinity) {
            chargeTime.textContent = "";
        } else {
            const hours = Math.floor(battery.chargingTime / 3600);
            const minutes = Math.floor((battery.chargingTime % 3600) / 60);
            chargeTime.textContent = `Time to full charge: ${hours}h ${minutes}m`;
        }
    }

    // Update every minute to ensure fresh data
    setInterval(() => {
        if ('getBattery' in navigator) {
            navigator.getBattery().then(updateBatteryInfo);
        }
    }, 60000);
});