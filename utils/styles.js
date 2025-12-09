// utils/styles.js

// --- STYLE UMUM (styles) ---
export const styles = {
    container: {
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f0f0', 
        padding: '20px',
    },
    header: {
        color: '#333',
        marginBottom: '20px',
    },
    contentBox: {
        backgroundColor: '#fff',
        border: '5px solid #000', 
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        padding: '20px',
        maxWidth: '550px', 
        width: '100%',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    cameraArea: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
    },
    resultArea: {
        textAlign: 'center',
        width: '100%',
    },
    canvasResult: {
        width: '100%',
        height: 'auto',
        border: '2px solid #ccc',
        borderRadius: '5px',
        display: 'block', 
    },
    downloadButton: {
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginRight: '10px',
    },
    retakeButton: {
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },
    selectInput: {
        padding: '10px',
        fontSize: '16px',
        margin: '10px 0',
        borderRadius: '5px',
        border: '1px solid #ccc',
        display: 'block',
        width: '100%',
    },
    startButton: {
        padding: '15px 30px',
        fontSize: '18px',
        fontWeight: 'bold',
        backgroundColor: '#0070f3', // Biru
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '15px',
    },
    statusText: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#333',
        marginBottom: '15px',
    },
};

// --- STYLE KHUSUS KAMERA (cameraStyles) ---
export const cameraStyles = { // <-- EKSPORT NAMED YANG BENAR
    container: {
        width: '100%',
        textAlign: 'center',
    },
    videoContainer: {
        width: '100%',
        paddingBottom: '100%',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '5px',
        border: '5px solid #333',
        marginBottom: '20px',
    },
    videoFeed: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    captureButton: {
        padding: '12px 30px', 
        fontSize: '20px', 
        backgroundColor: '#0070f3', 
        color: 'white', 
        border: 'none', 
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px #005bb5', 
        transition: 'background-color 0.2s',
    }
}