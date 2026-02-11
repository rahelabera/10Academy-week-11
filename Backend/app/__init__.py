from flask import Flask

def create_app():
    app = Flask(__name__, instance_relative_config=False)

    # Import and register blueprints
    from .routes.data import data_bp
    from .routes.changepoints import changepoints_bp

    app.register_blueprint(data_bp, url_prefix="/api")
    app.register_blueprint(changepoints_bp, url_prefix="/api")

    @app.route("/health")
    def health():
        return {"status": "ok"}, 200

    return app