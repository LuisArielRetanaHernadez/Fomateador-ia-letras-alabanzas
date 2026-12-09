process.loadEnvFile()


export const centralErrorHandler = (err, req, res, next) => {

    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";
    err.message = err.message || "Internal Server Error";

    if (process.env.NODE_MODE_ENV === "development") {
        return res.status(err.statusCode).json({
            success: false,
            status: err.status,
            statusCode: err.statusCode,
            message: err.message,
            stack: err.stack,
            error: err
        })
    } else if (process.env.NODE_MODE_ENV === "production") {
        return res.status(err.statusCode).json({
            success: false,
            status: err.status,
            statusCode: err.statusCode,
            message: err.message || "Internal Server Error"
        })
    }

    return res.status(err.statusCode).json({
        success: false,
        status: err.status,
        statusCode: err.statusCode,
        message: err.message || "Internal Server Error"
    })
}
