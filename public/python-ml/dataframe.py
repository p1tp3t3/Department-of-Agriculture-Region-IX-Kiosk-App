import pandas as pd

class DF:
    def __init__(self, path):
        self.path = path
        self.features = []
        
    def set_df_path(self, s):
        self.path = s
        
    def get_path(self):
        return self.path
    
    def get_df(self):
        return pd.read_csv(self.get_path())
    
    def clean_df(self):
        print('clean')
    
    def set_col(self, s):
        self.features = s
        
    def get_col(self):
        return self.features