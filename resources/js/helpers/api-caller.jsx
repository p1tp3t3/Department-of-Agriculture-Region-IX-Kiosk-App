import axios from "axios";

export class APICall {
  constructor({
    method = "get",
    link,
    data = null,
    setter = null,
    onSuccess = () => {},
    onError = () => {},
    onProgress = null, // optional
  }) {
    this.method = method.toLowerCase();
    this.link = link;
    this.headers = {
        "Content-Type": "multipart/form-data",
    };
    this.data = data;
    this.setter = setter;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onProgress = onProgress;
  }

  send() {
    axios.post(this.link, this.data, {
      "Content-Type": "multipart/form-data"
    })
    .then((e) => {
        this.onSuccess();
    })
    .catch((error) => {
        console.error(error.response || error.message);
        this.onError(error);
    })
  }

  async fetch() {
    try {
      const method = this.method == 'post' ? axios.post : axios.get

      const response = await method(this.link, this.data, {
        headers: this.headers,
        onDownloadProgress: this.onProgress
          ? (progressEvent) => {
              const percent = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              this.onProgress(percent);
            }
          : undefined,
      });

      if (this.setter) this.setter(response.data);
      this.onSuccess(response.data);
    } catch (error) {
      console.error(error.response || error.message);
      this.onError(error);
    }
  }

  async download() {
    try {
      const response = await axios.get(this.link, {
        headers: this.headers,
        responseType: "blob",
        onDownloadProgress: this.onProgress
          ? (progressEvent) => {
              const percent = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              this.onProgress(percent);
            }
          : undefined,
      });

      this.onSuccess(response.data);
      return response.data;
    } catch (error) {
      console.error(error.response || error.message);
      this.onError(error);
    }
  }
}
