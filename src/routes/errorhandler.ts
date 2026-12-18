import type { ErrorRequestHandler, RequestHandler } from "express";

export const notFoundReq: RequestHandler = (req, res) => {
    res.status(404).json({error: "Rota não encontrada"})
};

export const erroHandler: ErrorRequestHandler = (err, req, res, next) => {
    console.log(err);
    res.status(500).json({error: "Ocorreu um erro"});
};